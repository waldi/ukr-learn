# 🇺🇦 Ukrainian Cyrillic Reader

A clean, mobile-friendly web app for German-speaking learners to practice rapid Ukrainian Cyrillic reading and recognition automation. Zero dependencies, runs instantly in any browser.

## ✨ Features

### 3 Powerful Learning Modes

#### 📇 **Flashcard Mode**
- Large, centered Cyrillic words
- One-click reveal for transliteration + meaning
- "Again" / "Good" feedback buttons for spaced repetition
- Shuffle toggle for random order
- Audio pronunciation (SpeechSynthesis API)
- Real-time progress tracking
- Keyboard shortcuts: Space to flip, Enter to next

#### ⚡ **Speed Reading Mode**
- Rapid-fire word display (1-3 seconds)
- No translations shown initially (forces fast recognition)
- Configurable speed: Slow (3s), Medium (2s), Fast (1s)
- Batch sizes: 5, 10, or 15 words per session
- Results summary with meanings after each batch
- Perfect for "automation" training

#### ✍️ **Typing Mode**
- Show meaning (English) → User types Ukrainian word
- Instant feedback: Green (correct) or Red (incorrect)
- Shows correct answer on mistakes
- Progress tracking with accuracy percentage
- Reinforces both recognition and writing

### 🎯 Additional Features
- ✅ **Dark mode default** (easy on the eyes)
- ✅ **Mobile-first responsive design** (works on phones, tablets, desktops)
- ✅ **Keyboard shortcuts** (Space, Enter navigation)
- ✅ **Audio pronunciation** (Ukrainian via browser SpeechSynthesis)
- ✅ **LocalStorage progress** (resume where you left off)
- ✅ **No build step** (pure HTML/CSS/JS)
- ✅ **GitHub Pages compatible** (deploy instantly)

## 🚀 Quick Start

### Option 1: Open Locally
```bash
# Clone or download the repository
git clone https://github.com/afwbarbe/ukr-learn.git
cd ukr-learn

# Open in browser
open index.html  # macOS
start index.html  # Windows
xdg-open index.html  # Linux
```

### Option 2: Deploy to GitHub Pages
1. Push repository to GitHub
2. Go to Settings → Pages
3. Set source to `main` branch
4. Your app is live at `https://yourusername.github.io/ukr-learn`

### Option 3: Use from Any Static Host
- Vercel: `vercel deploy`
- Netlify: `netlify deploy --prod`
- Any web server serving static files

## 📊 Dataset

The app includes **150+ authentic Ukrainian words** organized by Cyrillic alphabet coverage:
- **а** (a), **б** (b), **в** (v), **г** (h), **д** (d)
- **е** (e), **ё** (yo), **ж** (zh), **з** (z), **і** (i)
- **й** (y), **к** (k), **л** (l), **м** (m), **н** (n)
- **о** (o), **п** (p), **р** (r), **с** (s), **т** (t)
- **у** (u), **ф** (f), **х** (kh), **ц** (ts), **ч** (ch)
- **ш** (sh), **щ** (shch), **ь** (soft sign), **ю** (yu), **я** (ya)

Each word includes:
- **Word** (Cyrillic)
- **Transliteration** (how to pronounce)
- **Meaning** (English)

## ⌨️ Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `Space` | Flip flashcard / Toggle translation |
| `Enter` | Next card |

## 🎨 Design Philosophy

- **Minimalist** - No unnecessary clutter
- **Dark mode first** - Reduces eye strain, looks modern
- **Large typography** - Easy to read Cyrillic at a glance
- **Centered layout** - Focuses attention
- **Touch-friendly** - Large button tap targets (mobile)
- **Fast** - No external dependencies, instant load

## 🛠️ Technical Details

### Stack
- **HTML5** - Semantic structure
- **CSS3** - Mobile-first, responsive grid, custom properties
- **Vanilla JavaScript** - No frameworks or build tools

### Browser Support
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

### Files
```
ukr-learn/
├── index.html      # App structure
├── style.css       # Responsive styling
├── app.js          # Core logic (all 3 modes)
├── data.js         # Ukrainian word dataset
└── README.md       # This file
```

### Key Technologies
- **SpeechSynthesis API** - Native audio pronunciation
- **LocalStorage API** - Save progress locally
- **CSS Grid/Flexbox** - Responsive layouts
- **CSS Custom Properties** - Easy theming

## 📱 Mobile Optimization

The app is optimized for mobile-first experience:
- Responsive breakpoints at 640px, 480px
- Touch-friendly button sizes (tap target 48x48px minimum)
- Optimizes font sizes for smaller screens
- Supports landscape and portrait orientations

## 🔧 Customization

### Change Dataset
Edit `data.js`:
```javascript
const DATA = [
  { word: "слово", transliteration: "slovo", meaning: "word" },
  { word: "дім", transliteration: "dim", meaning: "house" },
  // Add your words here
];
```

### Change Colors
Edit `style.css` CSS variables:
```css
:root {
  --accent-primary: #6366f1;      /* Main accent */
  --bg-primary: #0f1419;          /* Dark background */
  --success-color: #10b981;       /* Green for correct */
  --error-color: #ef4444;         /* Red for wrong */
}
```

### Disable Audio
In `app.js`, modify the SpeechSynthesis setup or set `STATE.audioEnabled = false`.

## ⚡ Performance

- **Load time**: < 100ms (no dependencies)
- **Bundle size**: ~50KB total (HTML + CSS + JS + data)
- **Memory usage**: Minimal (pure JS, no frameworks)
- **Works offline**: Yes (after first load)

## 🐛 Troubleshooting

### Audio not working?
- Check that SpeechSynthesis API is supported (most modern browsers do)
- Try toggling audio off/on with the button
- Some browsers require user interaction first

### Progress not saving?
- Ensure browser allows LocalStorage (check privacy settings)
- Check browser console for errors
- Try clearing cache and reloading

### Fonts look weird?
- Ensure system font stack is available
- Clear browser cache
- Try a different browser

## 🌍 Deployment Checklist

- [ ] Files created: `index.html`, `style.css`, `app.js`, `data.js`
- [ ] Test flashcard mode: click, flip, feedback
- [ ] Test speed reading: verify word timing
- [ ] Test typing mode: check validation
- [ ] Test audio (browser may need to enable)
- [ ] Test on mobile device
- [ ] Test keyboard shortcuts (Space, Enter)
- [ ] Verify LocalStorage persistence
- [ ] Push to GitHub/hosting service

## 💡 Learning Tips

### For Best Results:
1. **Flashcard Mode**: Warm-up, get familiar with words
2. **Speed Reading Mode**: Train automation (1-2 min sessions)
3. **Typing Mode**: Reinforce and test recall

### Daily Routine:
- 5 min: Flashcard shuffle mode
- 2 min: Speed reading (fast)
- 3 min: Typing mode practice

## 🎓 Linguistic Goals

This app helps learners achieve:
- ✅ **Cyrillic alphabet recognition** (automatic)
- ✅ **Word reading speed** (rapid, no translation delay)
- ✅ **Meaning recall** (word → definition)
- ✅ **Cyrillic writing** (Typing mode)
- ✅ **Pronunciation familiarity** (audio exposure)

## 📄 License

MIT License - Free to use, modify, and distribute.

## 🤝 Contributing

Found a bug or want to add words? 
1. Fork the repository
2. Edit `data.js` or fix issues
3. Test thoroughly
4. Create a pull request

---

**Happy learning!** 🎉 Remember: *Automation through repetition!*

For questions or suggestions, open an issue on GitHub.