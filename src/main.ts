import './style.css'
import { ImageGenerator, type PatternType, type ResolutionKey } from './imageGenerator'
import { appTemplate } from './templates'

document.querySelector<HTMLDivElement>('#app')!.innerHTML = appTemplate

const imageGenerator = new ImageGenerator()

// State management
let currentResolution: ResolutionKey = '1536';
let currentPattern: PatternType = 'noise';
let isColorMode: boolean = false;

// Get elements
const canvas = document.querySelector<HTMLCanvasElement>('#imageCanvas')!
const generateBtn = document.querySelector<HTMLButtonElement>('#generate')!
const downloadBtn = document.querySelector<HTMLButtonElement>('#download')!
const statusSection = document.querySelector('.status-section') as HTMLDivElement;
const loadingText = document.querySelector('.loading-text') as HTMLParagraphElement;

// Resolution buttons
const resolutionButtons = document.querySelectorAll('.resolution-btn');
resolutionButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    resolutionButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentResolution = btn.getAttribute('data-resolution') as ResolutionKey;
  });
});

// Color mode buttons
const colorButtons = document.querySelectorAll('.color-btn');
colorButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    colorButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    isColorMode = btn.getAttribute('data-color') === 'true';
  });
});




// Category tabs
const categoryTabs = document.querySelectorAll('.category-tab');
const patternCategories = document.querySelectorAll('.pattern-category');

categoryTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const category = tab.getAttribute('data-category') as string;
    
    // Update active tab
    categoryTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    
    // Show corresponding pattern category
    patternCategories.forEach(cat => {
      const catElement = cat as HTMLElement;
      if (catElement.getAttribute('data-category') === category) {
        catElement.classList.remove('hidden');
      } else {
        catElement.classList.add('hidden');
      }
    });
    
    // Select first pattern in the new category
    const firstPattern = document.querySelector(`.pattern-category[data-category="${category}"] .pattern-card`) as HTMLElement;
    if (firstPattern) {
      // Clear all active pattern cards
      document.querySelectorAll('.pattern-card').forEach(card => card.classList.remove('active'));
      firstPattern.classList.add('active');
      currentPattern = firstPattern.getAttribute('data-pattern') as PatternType;
    }
  });
});

// Pattern cards
const patternCards = document.querySelectorAll('.pattern-card');
patternCards.forEach(card => {
  card.addEventListener('click', () => {
    // Only allow selection within the current category
    const parentCategory = card.closest('.pattern-category') as HTMLElement;
    if (parentCategory && !parentCategory.classList.contains('hidden')) {
      patternCards.forEach(c => c.classList.remove('active'));
      card.classList.add('active');
      currentPattern = card.getAttribute('data-pattern') as PatternType;
    }
  });
});

// Generate button
generateBtn.addEventListener('click', async () => {
  if (generateBtn.disabled) return; // Prevent double-clicks
  
  generateBtn.disabled = true;
  downloadBtn.disabled = true;
  statusSection.classList.remove('hidden');
  
  // Update button text to show it's generating
  const btnText = generateBtn.querySelector('.btn-text');
  const originalText = btnText?.textContent || 'Generate';
  if (btnText) btnText.textContent = 'Generating...';
  
  try {
    
      if (loadingText) loadingText.textContent = 'Generating pattern...';
      
      await imageGenerator.generatePatternImageAsync(
        canvas, 
        currentResolution, 
        currentPattern, 
        isColorMode
      );
    
    downloadBtn.disabled = false;
  } catch (error) {
    console.error('Error generating image:', error);
    alert(`Error generating image: ${error instanceof Error ? error.message : 'Unknown error'}`);
  } finally {
    generateBtn.disabled = false;
    // Reset stop button text
    statusSection.classList.add('hidden');
    if (btnText) btnText.textContent = originalText;
    if (loadingText) loadingText.textContent = 'Generating...';
  }
});

// Download button
downloadBtn.addEventListener('click', () => {
  let filename: string;  
  filename = `random-bw-image-${currentPattern}-${currentResolution}-${Date.now()}.png`;
  imageGenerator.downloadImage(canvas, filename);
});

// Initialize with default values on page load
setTimeout(() => {
  generateBtn.click();
}, 500);
