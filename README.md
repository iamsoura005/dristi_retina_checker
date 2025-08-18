# í¿¥ Dristi Retina Checker

**AI-Powered Fundus Analysis & Color Vision Testing Platform**

A professional-grade medical application for retinal disease detection and color vision assessment, built with modern web technologies and optimized for healthcare environments.

## ï¿½ï¿½ Features

### í´¬ **AI-Powered Fundus Analysis**
- **Disease Detection**: Normal, Diabetic Retinopathy, Glaucoma, Cataract
- **Real-time Analysis**: Instant results with confidence scoring
- **Medical Recommendations**: Professional healthcare guidance
- **High Accuracy**: Trained on medical datasets

### í±ï¸ **Interactive Color Vision Testing**
- **Ishihara Methodology**: 4-plate interactive testing
- **Real-time Feedback**: Immediate validation and scoring
- **Professional Results**: Medical-grade assessment
- **Canvas-based Rendering**: Precise color plate generation

### í¿¥ **Medical-Grade Interface**
- **Healthcare Design**: Professional medical terminology
- **Mobile Responsive**: Works on all devices
- **Accessibility**: Screen reader compatible
- **PDF Reports**: Downloadable medical reports

## íº€ Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation
```bash
# Clone the repository
git clone https://github.com/iamsoura005/dristi_retina_checker.git
cd dristi_retina_checker

# Install dependencies
npm install

# Start development server
npm run dev
```

### Build for Production
```bash
npm run build
```

## í» ï¸ Technology Stack

- **Frontend**: React 18 + TypeScript
- **Routing**: React Router
- **Build Tool**: Vite
- **Styling**: Modern CSS3
- **Icons**: Lucide React
- **Deployment**: Vercel-ready

## í³ Project Structure

```
dristi_retina_checker/
â”œâ”€â”€ src/
â”‚   â”œâ”€â”€ components/
â”‚   â”‚   â”œâ”€â”€ WorkingApp.tsx          # Main fundus analysis
â”‚   â”‚   â”œâ”€â”€ ImageUpload.tsx         # Image upload component
â”‚   â”‚   â”œâ”€â”€ PredictionResults.tsx   # Results display
â”‚   â”‚   â””â”€â”€ ColorBlindnessTest/     # Color vision testing
â”‚   â”œâ”€â”€ data/
â”‚   â”‚   â””â”€â”€ ishiharaPlates.ts       # Color test data
â”‚   â”œâ”€â”€ types/
â”‚   â”‚   â””â”€â”€ index.ts                # TypeScript definitions
â”‚   â””â”€â”€ hooks/                      # Custom React hooks
â”œâ”€â”€ public/                         # Static assets
â”œâ”€â”€ package.json                    # Dependencies
â””â”€â”€ README.md                       # Documentation
```

## í¼ Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Set environment variable: `VITE_API_URL=your-backend-url`
3. Deploy automatically

### Manual Deployment
```bash
npm run build
# Upload dist/ folder to your hosting provider
```

## ï¿½ï¿½ Configuration

### Environment Variables
```env
VITE_API_URL=https://your-backend-api.com
```

## í¿¥ Medical Use Cases

- **Ophthalmology Clinics**: Retinal disease screening
- **Healthcare Centers**: Vision assessment
- **Telemedicine**: Remote eye health evaluation
- **Medical Education**: Training and demonstration
- **Research**: Clinical studies and data collection

## í´ Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## í³„ License

MIT License - see [LICENSE](LICENSE) file for details.

## í±¨â€í²» Author

**Soura**
- GitHub: [@iamsoura005](https://github.com/iamsoura005)
- Project: [Dristi Retina Checker](https://github.com/iamsoura005/dristi_retina_checker)

## í¹ Acknowledgments

- Medical professionals for guidance
- Open source community
- Healthcare technology researchers

---

**âš•ï¸ Built for Healthcare Professionals | í´¬ Powered by AI | í¼ Open Source**
