from flask import Flask, request, jsonify

app = Flask(__name__)

# Store logged content in a list
logged_content = []

@app.route('/log', methods=['POST'])
def log_content():
    content = request.get_json()
    logged_content.append(content)
    return jsonify({"status": "success", "message": "Content logged successfully"}), 200

@app.route('/logs', methods=['GET'])
def get_logs():
    return jsonify(logged_content)

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)
