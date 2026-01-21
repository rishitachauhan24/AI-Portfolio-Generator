"""
AI Portfolio Generator - Run Script
This script starts the Flask application
"""

from app import app

if __name__ == '__main__':
    print("=" * 60)
    print("🤖 AI Portfolio Generator Starting...")
    print("=" * 60)
    print("\n📱 Application URL: http://localhost:5000")
    print("🛑 Press CTRL+C to stop the server\n")
    print("=" * 60)
    
    app.run(
        debug=True,
        host='0.0.0.0',
        port=5000
    )
