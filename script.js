document.addEventListener('DOMContentLoaded', function() {
    const uploadArea = document.getElementById('uploadArea');
    const fileInput = document.getElementById('fileInput');
    const selectedFile = document.getElementById('selectedFile');
    const fileName = document.getElementById('fileName');
    const fileSize = document.getElementById('fileSize');
    const removeFile = document.getElementById('removeFile');
    const uploadBtn = document.getElementById('uploadBtn');
    const progressContainer = document.getElementById('progressContainer');
    const progress = document.getElementById('progress');
    const progressText = document.getElementById('progressText');
    const successResult = document.getElementById('successResult');
    const errorResult = document.getElementById('errorResult');
    const fileUrl = document.getElementById('fileUrl');
    const copyBtn = document.getElementById('copyBtn');
    const errorMessage = document.getElementById('errorMessage');
    
    // Browse files when upload area is clicked
    uploadArea.addEventListener('click', () => {
        fileInput.click();
    });
    
    // Handle file selection
    fileInput.addEventListener('change', function() {
        if (this.files.length > 0) {
            const file = this.files[0];
            displaySelectedFile(file);
        }
    });
    
    // Handle drag and drop
    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.style.background = '#f0f2ff';
        uploadArea.style.borderColor = '#4776E6';
    });
    
    uploadArea.addEventListener('dragleave', () => {
        uploadArea.style.background = '#f8f9ff';
        uploadArea.style.borderColor = '#8E54E9';
    });
    
    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.style.background = '#f8f9ff';
        uploadArea.style.borderColor = '#8E54E9';
        
        if (e.dataTransfer.files.length > 0) {
            fileInput.files = e.dataTransfer.files;
            displaySelectedFile(e.dataTransfer.files[0]);
        }
    });
    
    // Remove selected file
    removeFile.addEventListener('click', () => {
        resetFileSelection();
    });
    
    // Upload file
    uploadBtn.addEventListener('click', uploadFile);
    
    // Copy URL to clipboard
    copyBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(fileUrl.textContent)
            .then(() => {
                const originalText = copyBtn.textContent;
                copyBtn.textContent = 'Copied!';
                setTimeout(() => {
                    copyBtn.textContent = originalText;
                }, 2000);
            })
            .catch(err => {
                console.error('Failed to copy: ', err);
            });
    });
    
    function displaySelectedFile(file) {
        fileName.textContent = file.name;
        fileSize.textContent = formatFileSize(file.size);
        selectedFile.style.display = 'flex';
        uploadBtn.disabled = false;
        
        // Set appropriate file icon
        const fileIcon = selectedFile.querySelector('.file-icon');
        if (file.type.startsWith('image/')) {
            fileIcon.className = 'fas fa-file-image file-icon';
        } else if (file.type.startsWith('video/')) {
            fileIcon.className = 'fas fa-file-video file-icon';
        } else if (file.type.startsWith('audio/')) {
            fileIcon.className = 'fas fa-file-audio file-icon';
        } else if (file.type.includes('pdf')) {
            fileIcon.className = 'fas fa-file-pdf file-icon';
        } else if (file.type.includes('zip') || file.type.includes('rar')) {
            fileIcon.className = 'fas fa-file-archive file-icon';
        } else {
            fileIcon.className = 'fas fa-file file-icon';
        }
    }
    
    function resetFileSelection() {
        fileInput.value = '';
        selectedFile.style.display = 'none';
        uploadBtn.disabled = true;
        progressContainer.style.display = 'none';
        successResult.style.display = 'none';
        errorResult.style.display = 'none';
    }
    
    function formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }
    
    function uploadFile() {
        if (!fileInput.files.length) return;
        
        const file = fileInput.files[0];
        const formData = new FormData();
        formData.append('file', file);
        
        // Show progress
        progressContainer.style.display = 'block';
        progress.style.width = '0%';
        progressText.textContent = '0%';
        uploadBtn.disabled = true;
        successResult.style.display = 'none';
        errorResult.style.display = 'none';
        
        // Simulate progress for demonstration
        let progressValue = 0;
        const progressInterval = setInterval(() => {
            progressValue += Math.random() * 10;
            if (progressValue >= 90) {
                clearInterval(progressInterval);
            }
            progress.style.width = `${progressValue}%`;
            progressText.textContent = `${Math.round(progressValue)}%`;
        }, 200);
        
        // Make API request
        fetch('https://sii3.top/api/upload.php', {
            method: 'POST',
            body: formData
        })
        .then(response => {
            clearInterval(progressInterval);
            progress.style.width = '100%';
            progressText.textContent = '100%';
            
            if (response.ok) {
                return response.json();
            } else {
                throw new Error('Upload failed');
            }
        })
        .then(data => {
            // In a real implementation, you would use the actual response from the API
            // For demonstration, we'll simulate a successful response
            setTimeout(() => {
                fileUrl.textContent = `https://sii3.top/files/${file.name}`;
                successResult.style.display = 'block';
                uploadBtn.disabled = false;
            }, 500);
        })
        .catch(error => {
            clearInterval(progressInterval);
            errorMessage.textContent = error.message;
            errorResult.style.display = 'block';
            uploadBtn.disabled = false;
        });
    }
});