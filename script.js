// Custom script for 3D model viewer loading state and interactions
document.addEventListener('DOMContentLoaded', () => {
    const modelViewer = document.querySelector('model-viewer');
    const progressBar = document.querySelector('.progress-bar');
    const updateBar = document.querySelector('.update-bar');

    // Update progress bar as model loads
    modelViewer.addEventListener('progress', (event) => {
        const progress = event.detail.totalProgress * 100;
        updateBar.style.width = `${progress}%`;
        
        // Hide progress bar when fully loaded
        if (progress === 100) {
            setTimeout(() => {
                progressBar.classList.add('hide');
            }, 500);
        } else {
            progressBar.classList.remove('hide');
        }
    });

    // Optional: Log when model is completely ready
    modelViewer.addEventListener('load', () => {
        console.log('Modelo 3D cargado con éxito');
    });
});
