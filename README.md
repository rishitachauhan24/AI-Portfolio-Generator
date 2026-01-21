# 🤖 AI-Powered Portfolio Generator

एक Smart Web Application जो AI की मदद से automatically आपका Professional Portfolio Website बनाता है - **बिना Coding के!**

![Portfolio Generator](https://img.shields.io/badge/AI-Powered-blue)
![Python](https://img.shields.io/badge/Python-3.8+-green)
![Flask](https://img.shields.io/badge/Flask-3.0-red)

## ✨ Features

### 🎯 Main Features
- ✅ **Simple Form Interface** - आसान form में details भरें
- ✅ **AI Text Enhancement** - AI आपके text को professional बनाता है
- ✅ **4 Beautiful Themes** - Modern, Classic, Minimal, Creative
- ✅ **Live Preview** - Real-time में अपना portfolio देखें
- ✅ **One-Click Download** - HTML format में download करें
- ✅ **Responsive Design** - सभी devices पर perfect दिखे
- ✅ **No Coding Required** - बिल्कुल आसान!

### 📋 Sections Included
- Personal Information (Name, Title, Photo)
- About Me (AI-enhanced)
- Skills
- Education
- Projects (with links)
- Work Experience
- Contact Details (Email, Phone, LinkedIn, GitHub)

## 🚀 Installation & Setup

### Prerequisites
- Python 3.8 या उससे ऊपर
- pip (Python package installer)

### Step 1: Clone या Download करें
```bash
cd Project-2
```

### Step 2: Virtual Environment बनाएं (Optional but Recommended)
```bash
python -m venv venv

# Windows पर:
venv\Scripts\activate

# Mac/Linux पर:
source venv/bin/activate
```

### Step 3: Dependencies Install करें
```bash
pip install -r requirements.txt
```

### Step 4: Application Run करें
```bash
python app.py
```

### Step 5: Browser में खोलें
```
http://localhost:5000
```

## 📁 Project Structure

```
Project-2/
│
├── app.py                 # Main Flask application
├── requirements.txt       # Python dependencies
├── .env.example          # Environment variables example
├── .gitignore           # Git ignore file
│
├── templates/
│   └── index.html       # Main form page
│
└── static/
    ├── css/
    │   └── style.css    # Styling
    ├── js/
    │   └── script.js    # JavaScript logic
    └── uploads/         # User uploaded files
```

## 🎨 Available Themes

1. **Modern** - Purple gradient theme (Default)
2. **Classic** - Blue professional theme
3. **Minimal** - Clean dark theme
4. **Creative** - Pink & purple vibrant theme

## 💡 How to Use

### Step 1: अपनी जानकारी भरें
Form में ये details भरें:
- नाम और Professional Title
- Photo upload करें (optional)
- About Me section
- Education details
- Skills (comma-separated)
- Projects
- Work Experience (optional)
- Contact information

### Step 2: AI Enhancement का इस्तेमाल करें
- "About Me" और अन्य text fields में **"AI से Enhance करें"** button दबाएं
- AI आपके text को professional बना देगा

### Step 3: Theme चुनें
4 themes में से अपनी पसंद का theme select करें

### Step 4: Preview देखें
**"Preview देखें"** button दबाकर live preview देखें

### Step 5: Download करें
**"Download HTML"** button से अपना portfolio download करें

## 🔧 Configuration

### OpenAI API Integration (Optional)
अगर आप real OpenAI API use करना चाहते हैं:

1. `.env.example` को `.env` में rename करें
2. अपना OpenAI API key add करें:
```
OPENAI_API_KEY=your-api-key-here
```

3. `requirements.txt` में uncomment करें:
```
openai==1.3.0
```

4. `app.py` में OpenAI code uncomment करें

**Note:** बिना API key के भी app काम करेगा (basic enhancement के साथ)

## 🌐 Deployment

### GitHub Pages पर Deploy करें
1. Generated HTML file को GitHub repository में upload करें
2. Settings > Pages में जाएं
3. Source select करें और Save करें

### Render / Heroku पर Deploy करें
```bash
# Render.com पर:
1. GitHub से connect करें
2. Build Command: pip install -r requirements.txt
3. Start Command: python app.py
```

## 📸 Screenshots

### Main Form
![Form Screenshot](https://via.placeholder.com/800x400?text=Portfolio+Generator+Form)

### Generated Portfolio
![Portfolio Screenshot](https://via.placeholder.com/800x400?text=Generated+Portfolio)

## 🛠️ Technologies Used

| Technology | Purpose |
|------------|---------|
| Python 3.8+ | Backend programming |
| Flask 3.0 | Web framework |
| HTML5 | Structure |
| CSS3 | Styling & animations |
| JavaScript (ES6+) | Frontend logic |
| Font Awesome | Icons |
| Google Fonts | Typography |

## 🔮 Future Enhancements

- [ ] PDF Export functionality (html2pdf integration)
- [ ] More themes (10+ themes)
- [ ] Dark mode toggle
- [ ] Multi-language support
- [ ] Direct GitHub Pages deployment
- [ ] Portfolio analytics
- [ ] Custom domain support
- [ ] Social media preview cards

## 🐛 Troubleshooting

### Port already in use error
```bash
# Windows पर:
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# या दूसरा port use करें:
python app.py --port 5001
```

### Module not found error
```bash
pip install -r requirements.txt --upgrade
```

## 📝 License

MIT License - Free to use for personal and commercial projects

## 👨‍💻 Developer

Made with ❤️ for NavGurukul students

## 🤝 Contributing

Contributions welcome! Please feel free to submit a Pull Request.

## 📧 Support

अगर कोई problem हो तो:
1. GitHub Issues में post करें
2. या email करें: support@example.com

## 🎓 Learning Resources

इस project से आप सीख सकते हैं:
- Flask Web Development
- Frontend (HTML/CSS/JS)
- AI Integration
- Form Handling
- File Upload/Download
- Responsive Design

---

### ⭐ अगर यह project पसंद आया तो Star ⭐ करना ना भूलें!

**Happy Coding! 🚀**
