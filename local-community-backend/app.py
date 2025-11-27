from flask import Flask
from flask_cors import CORS
from flask_jwt_extended import JWTManager
from dotenv import load_dotenv
from config import Config
from models import db  # ✅ Correct import
from routes.users import user_bp
from routes.events import event_bp
from routes.announcements import announcement_bp
from routes.services import service_bp
from routes.community import community_bp 

load_dotenv()

app = Flask(__name__)
CORS(app)
app.config.from_object(Config)

jwt = JWTManager(app)
db.init_app(app)

# Register blueprints
app.register_blueprint(user_bp, url_prefix="/api/users")
app.register_blueprint(event_bp, url_prefix="/api/events")
app.register_blueprint(announcement_bp, url_prefix="/api/announcements")
app.register_blueprint(service_bp, url_prefix="/api/services")
app.register_blueprint(community_bp, url_prefix='/api/community')

@app.route("/")
def index():
    return {"message": "Local Community Connect Backend Running"}

if __name__ == "__main__":
    app.run(debug=True)
