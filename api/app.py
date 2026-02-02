from flask import Flask, request, jsonify
from flask_cors import CORS
from pymongo import MongoClient
from bson import ObjectId
from datetime import datetime
import os
from werkzeug.security import generate_password_hash, check_password_hash
import jwt
from functools import wraps

app = Flask(__name__)
CORS(app)

# MongoDB connection
client = MongoClient('mongodb://localhost:27017/')
db = client['newzwrite']

# JWT Configuration
app.config['SECRET_KEY'] = 'be7838bedcafa828fe563cfb3d1cc35e1e654bda2963b72631dd3014d141dd6d'  # Change this to a secure secret key

def token_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        token = request.headers.get('Authorization')
        if not token:
            return jsonify({'message': 'Token is missing'}), 401
        try:
            token = token.split(' ')[1]
            data = jwt.decode(token, app.config['SECRET_KEY'], algorithms=["HS256"])
            current_user = db.users.find_one({'_id': ObjectId(data['user_id'])})
        except:
            return jsonify({'message': 'Token is invalid'}), 401
        return f(current_user, *args, **kwargs)
    return decorated

@app.route('/api/register', methods=['POST'])
def register():
    data = request.json
    if db.users.find_one({'email': data['email']}):
        return jsonify({'message': 'Email already exists'}), 400
    
    hashed_password = generate_password_hash(data['password'])
    user = {
        'username': data['username'],
        'email': data['email'],
        'password': hashed_password,
        'profile_picture': data.get('profile_picture', ''),
        'followers': [],
        'following': [],
        'created_at': datetime.utcnow()
    }
    
    result = db.users.insert_one(user)
    token = jwt.encode({
        'user_id': str(result.inserted_id),
        'exp': datetime.utcnow() + timedelta(days=1)
    }, app.config['SECRET_KEY'])
    
    return jsonify({'token': token}), 201

@app.route('/api/login', methods=['POST'])
def login():
    data = request.json
    user = db.users.find_one({'email': data['email']})
    
    if user and check_password_hash(user['password'], data['password']):
        token = jwt.encode({
            'user_id': str(user['_id']),
            'exp': datetime.utcnow() + timedelta(days=1)
        }, app.config['SECRET_KEY'])
        return jsonify({'token': token})
    
    return jsonify({'message': 'Invalid credentials'}), 401

@app.route('/api/posts', methods=['GET'])
@token_required
def get_posts(current_user):
    category = request.args.get('category', 'all')
    query = {} if category == 'all' else {'category': category}
    
    posts = list(db.posts.find(query).sort('created_at', -1))
    for post in posts:
        post['_id'] = str(post['_id'])
        post['author_id'] = str(post['author_id'])
    
    return jsonify(posts)

@app.route('/api/posts', methods=['POST'])
@token_required
def create_post(current_user):
    data = request.json
    post = {
        'title': data['title'],
        'content': data['content'],
        'category': data['category'],
        'author_id': current_user['_id'],
        'media': data.get('media', []),
        'likes': [],
        'comments': [],
        'created_at': datetime.utcnow()
    }
    
    result = db.posts.insert_one(post)
    post['_id'] = str(result.inserted_id)
    return jsonify(post), 201

@app.route('/api/posts/<post_id>/like', methods=['POST'])
@token_required
def toggle_like(current_user, post_id):
    post = db.posts.find_one({'_id': ObjectId(post_id)})
    if not post:
        return jsonify({'message': 'Post not found'}), 404
    
    user_id = str(current_user['_id'])
    if user_id in post['likes']:
        db.posts.update_one(
            {'_id': ObjectId(post_id)},
            {'$pull': {'likes': user_id}}
        )
    else:
        db.posts.update_one(
            {'_id': ObjectId(post_id)},
            {'$push': {'likes': user_id}}
        )
    
    return jsonify({'message': 'Success'})

@app.route('/api/posts/<post_id>/comments', methods=['POST'])
@token_required
def add_comment(current_user, post_id):
    data = request.json
    comment = {
        'content': data['content'],
        'author_id': current_user['_id'],
        'created_at': datetime.utcnow()
    }
    
    db.posts.update_one(
        {'_id': ObjectId(post_id)},
        {'$push': {'comments': comment}}
    )
    
    return jsonify(comment), 201

@app.route('/api/users/<user_id>/follow', methods=['POST'])
@token_required
def toggle_follow(current_user, user_id):
    if str(current_user['_id']) == user_id:
        return jsonify({'message': 'Cannot follow yourself'}), 400
    
    target_user = db.users.find_one({'_id': ObjectId(user_id)})
    if not target_user:
        return jsonify({'message': 'User not found'}), 404
    
    current_user_id = str(current_user['_id'])
    if current_user_id in target_user['followers']:
        db.users.update_one(
            {'_id': ObjectId(user_id)},
            {'$pull': {'followers': current_user_id}}
        )
        db.users.update_one(
            {'_id': current_user['_id']},
            {'$pull': {'following': user_id}}
        )
    else:
        db.users.update_one(
            {'_id': ObjectId(user_id)},
            {'$push': {'followers': current_user_id}}
        )
        db.users.update_one(
            {'_id': current_user['_id']},
            {'$push': {'following': user_id}}
        )
    
    return jsonify({'message': 'Success'})

if __name__ == '__main__':
    app.run(debug=True, port=5000)