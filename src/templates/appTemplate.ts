import { headerTemplate } from './header';
import { resolutionSectionTemplate } from './resolutionSection';
import { colorSectionTemplate } from './colorSection';
import { patternSectionTemplate } from './patternSection';
import { actionSectionTemplate } from './actionSection';
import { canvasSectionTemplate } from './canvasSection';

export const appTemplate = `
  <div class="app-container">
    ${headerTemplate}
    
    <div class="main-content">
      <div class="controls-panel">
        ${resolutionSectionTemplate}
        ${colorSectionTemplate}
        ${patternSectionTemplate}
        ${actionSectionTemplate}
      </div>

      ${canvasSectionTemplate}
    </div>
  </div>
`;
