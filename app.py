from flask import Flask, render_template, request, jsonify, send_file
import os
import json
from datetime import datetime
import re
import webbrowser
from threading import Timer

app = Flask(__name__)
app.config['SECRET_KEY'] = 'your-secret-key-here'
app.config['UPLOAD_FOLDER'] = 'static/uploads'

# Create upload folder if it doesn't exist
os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)

# AI Text Enhancement Function
def enhance_text_with_ai(text, field_type):
    """
    Enhance text using AI (OpenAI API)
    For now, we'll use a simple enhancement logic.
    You can replace this with actual OpenAI API call.
    """
    try:
        # Simple enhancement logic (replace with OpenAI API)
        if field_type == "about":
            enhanced = f"Passionate professional with expertise in {text}. Dedicated to continuous learning and innovation."
        elif field_type == "skills":
            # Format skills properly - capitalize and clean up
            skills_list = [skill.strip().title() for skill in text.split(',') if skill.strip()]
            enhanced = ', '.join(skills_list)
        elif field_type == "project_description":
            enhanced = f"Developed {text}. Implemented best practices and modern technologies to ensure optimal performance."
        else:
            enhanced = text
        
        return enhanced
    except Exception as e:
        print(f"Enhancement error: {e}")
        return text

# OpenAI Integration (Optional - requires API key)
def enhance_with_openai(text, field_type):
    """
    Use OpenAI API to enhance text
    Uncomment and configure when you have API key
    """
    try:
       
        return enhance_text_with_ai(text, field_type)
    except:
        return enhance_text_with_ai(text, field_type)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/enhance-text', methods=['POST'])
def enhance_text():
    """API endpoint to enhance text using AI"""
    try:
        data = request.json
        if not data:
            return jsonify({
                'success': False,
                'error': 'No data provided'
            }), 400
            
        text = data.get('text', '')
        field_type = data.get('field_type', 'general')
        
        if not text:
            return jsonify({
                'success': False,
                'error': 'No text provided'
            }), 400
        
        enhanced_text = enhance_with_openai(text, field_type)
        
        return jsonify({
            'success': True,
            'original': text,
            'enhanced': enhanced_text
        })
    except Exception as e:
        print(f"Error in enhance_text: {e}")
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@app.route('/generate-portfolio', methods=['POST'])
def generate_portfolio():
    """Generate portfolio HTML"""
    try:
        data = request.json
        theme = data.get('theme', 'modern')
        
        # Store portfolio data
        portfolio_id = datetime.now().strftime('%Y%m%d%H%M%S')
        
        return jsonify({
            'success': True,
            'portfolio_id': portfolio_id,
            'preview_url': f'/preview/{portfolio_id}'
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@app.route('/preview/<portfolio_id>')
def preview_portfolio(portfolio_id):
    """Preview generated portfolio"""
    return render_template('preview.html', portfolio_id=portfolio_id)

@app.route('/download-html', methods=['POST'])
def download_html():
    """Download portfolio as HTML file"""
    try:
        data = request.json
        html_content = data.get('html', '')
        
        # Generate filename
        filename = f"portfolio_{datetime.now().strftime('%Y%m%d%H%M%S')}.html"
        filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        
        # Save HTML file
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(html_content)
        
        return send_file(filepath, as_attachment=True, download_name=filename)
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

def open_browser():
    """Open browser automatically after server starts"""
    webbrowser.open('http://127.0.0.1:5000')

if __name__ == '__main__':
    # Open browser after 1.5 seconds (gives time for server to start)
    Timer(1.5, open_browser).start()
    app.run(debug=True, port=5000)
