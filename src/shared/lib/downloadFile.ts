export function downloadFile(fileName:string, fileContent: string) {
  const blob = new Blob([fileContent], { type: 'text/plain;charset=utf-8' });
  const url = window.URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = `${fileName}.txt`;
  link.click();

  window.URL.revokeObjectURL(url);
}
