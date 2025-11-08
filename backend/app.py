from flask import Flask, session, request
from flask_cors import CORS
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from models import Base


app = Flask(__name__)
app.secret_key = 'your_secret_key'  # Set a secret key for session management
CORS(app)

# Database setup
DATABASE_URL = "postgresql://your_username:your_password@db/your_database"
engine = create_engine(DATABASE_URL)
Session = sessionmaker(bind=engine)

# Create the database tables
Base.metadata.create_all(engine)

# Register the wishlist blueprint
app.register_blueprint(wishlist_bp)

# Example login route to set user session
@app.route('/login', methods=['POST'])
def login():
    data = request.json
    db_session = Session()
    user = db_session.query(User).filter(User.email == data['email']).first()
    if user and user.password_hash == data['password']:  # Replace with proper password hashing
        session['user_id'] = user.id  # Store user ID in session
        db_session.close()
        return jsonify({"message": "Login successful"}), 200
    db_session.close()
    return jsonify({"message": "Invalid credentials"}), 401

if __name__ == '__main__':
    app.run(debug=True)