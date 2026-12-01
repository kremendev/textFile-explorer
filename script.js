// Write your JavaScript here.
let fileContents = '';

document.getElementById('readBtn').onclick = readFile;

async function readFile() {
   let file = document.getElementById('fileInput').files[0];

   if (!file) {
      document.getElementById('message').textContent = 'No file selected.';
      return;
   }

   fileContents = await file.text();

   document.getElementById('fileContents').textContent = fileContents;
   document.getElementById('message').textContent = '';

   if (!file.name.toLowerCase().endsWith('.txt')) {
      document.getElementById('message').textContent =
         'Please select a .txt file.';
      return;
   }

   try {
      fileContents = await file.text();
   } catch (error) {
      document.getElementById('message').textContent =
         'Unable to read the file';
      return;
   }

   document.getElementById('fileContents').textContent = fileContents;
   document.getElementById('message').textContent = '';
   resetResults();
   setControls(true);

   document.getElementById('statsBtn').onclick = showStatistics;
   function showStatistics() {
      let words = 0;
      let lines = 0;
      if (fileContents.trim() !== '') {
         words = fileContents.trim().split(/\s+/).length;
         lines = fileContents.split(/\r\n|\r|\n/).length;
      }
      document.getElementById('wordCount').textContent = `Word Count: ${words}`;
      document.getElementById('characterCount').textContent =
         fileContents.length;
      document.getElementById('lineCount').textContent = `Line Count: ${lines}`;
   }
}
