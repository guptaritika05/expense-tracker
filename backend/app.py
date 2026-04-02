from flask import Flask
from config import Config
from extensions import db, ma
from routes.expense_routes import expense_bp
from flask_cors import CORS

app = Flask(__name__)
app.config.from_object(Config)

CORS(app)

db.init_app(app)
ma.init_app(app)

app.register_blueprint(expense_bp, url_prefix="/api")

with app.app_context():
    db.create_all()

if __name__ == "__main__":
    app.run(debug=True)