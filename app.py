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
            enhanced = text.title()
        elif field_type == "project_description":
            enhanced = f"Developed {text}. Implemented best practices and modern technologies to ensure optimal performance."
        else:
            enhanced = text
        
        return enhanced
    except Exception as e:
        return text

# OpenAI Integration (Optional - requires API key)
def enhance_with_openai(text, field_type):
    """
    Use OpenAI API to enhance text
    Uncomment and configure when you have API key
    """
    try:
        # Uncomment below when you have OpenAI API key
        # import openai
        # openai.api_key = "your-api-key-here"
        
        # prompts = {
        #     "about": f"Make this 'About Me' section professional and engaging: {text}",
        #     "skills": f"Format these skills professionally: {text}",
        #     "project": f"Make this project description professional: {text}",
        #     "experience": f"Enhance this work experience description: {text}"
        # }
        
        # response = openai.ChatCompletion.create(
        #     model="gpt-3.5-turbo",
        #     messages=[{"role": "user", "content": prompts.get(field_type, text)}],
        #     max_tokens=200
        # )
        # return response.choices[0].message.content.strip()
        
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
        text = data.get('text', '')
        field_type = data.get('field_type', 'general')
        
        enhanced_text = enhance_with_openai(text, field_type)
        
        return jsonify({
            'success': True,
            'original': text,
            'enhanced': enhanced_text
        })
    except Exception as e:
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
