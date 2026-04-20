# 🇺🇦 Ukrainian Cyrillic Reader

A clean, mobile-friendly web app for German-speaking learners to practice rapid Ukrainian Cyrillic reading and recognition automation. Zero dependencies, runs instantly in any browser.

The browser app remains a lightweight static site. An optional Node script can generate reusable Ukrainian pronunciation files into `app/audio/` via the OpenAI text-to-speech API, and the app will use those files before falling back to browser speech synthesis.

## ✨ Features

### 3 Powerful Learning Modes!

#### 📇 **Flashcard Mode**

- Large, centered Cyrillic words
- One-click reveal for transliteration + meaning
- "Again" / "Good" feedback buttons for spaced repetition
- Shuffle toggle for random order
- Audio pronunciation with local MP3 playback and SpeechSynthesis fallback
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
- ✅ **Audio pronunciation** (local MP3 files first, browser SpeechSynthesis fallback)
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
open app/index.html  # macOS
start app/index.html  # Windows
xdg-open app/index.html  # Linux
```

### Optional: Generate Audio Files With OpenAI

```bash
npm install
OPENAI_API_KEY=your_api_key_here npm run generate-audio
```

The script writes `.mp3` files to `app/audio/` using each word's transliteration as the filename, for example `abetka.mp3`.

Optional environment variables:

- `OPENAI_TTS_MODEL` to override the default model (`gpt-4o-mini-tts`)
- `OPENAI_TTS_VOICE` to override the default voice (`nova`)

To regenerate files that already exist:

```bash
OPENAI_API_KEY=your_api_key_here npm run generate-audio -- --force
```

### Option 2: Deploy to GitHub Pages

This repo keeps the browser app in `app/`, so GitHub Pages is deployed with the included GitHub Actions workflow instead of the branch folder picker.

1. Push repository to GitHub.
2. Go to Settings → Pages.
3. Set the source to `GitHub Actions` if GitHub has not already selected it.
4. Let the `Deploy GitHub Pages` workflow run on the `main` branch.
5. Your app is live at `https://yourusername.github.io/ukr-learn`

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

| Key     | Action                              |
| ------- | ----------------------------------- |
| `Space` | Flip flashcard / Toggle translation |
| `Enter` | Next card                           |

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

Optional tooling for audio generation:

- **Node.js** - Runs the batch generation script
- **OpenAI Node SDK** - Calls the text-to-speech API

### Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

### Files

```
ukr-learn/
├── README.md                         # Project documentation
├── package.json                      # Optional audio generation tooling
├── scripts/
│   └── generate-ukrainian-audio.js   # OpenAI TTS batch generator
└── app/
  ├── index.html                    # App structure
  ├── style.css                     # Responsive styling
  ├── app.js                        # Core logic (all 3 modes)
  ├── data.js                       # Ukrainian word dataset
  └── audio/                        # Generated pronunciation files
```

### Key Technologies

- **HTMLAudioElement** - Plays generated pronunciation files from `app/audio/`
- **SpeechSynthesis API** - Fallback pronunciation when no local audio file is available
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
  --accent-primary: #6366f1; /* Main accent */
  --bg-primary: #0f1419; /* Dark background */
  --success-color: #10b981; /* Green for correct */
  --error-color: #ef4444; /* Red for wrong */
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

- Ensure the generated `.mp3` files exist in `app/audio/`
- Check that SpeechSynthesis API is supported if the app needs to fall back
- Try toggling audio off/on with the button
- Some browsers require user interaction first

### Audio generation script failing?

- Ensure `OPENAI_API_KEY` is set in your environment
- Run `npm install` before `npm run generate-audio`
- Check that your OpenAI account has access to the selected TTS model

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

**Happy learning!** 🎉 Remember: _Automation through repetition!_

For questions or suggestions, open an issue on GitHub.
