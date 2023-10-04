export default function formatDateToDDMMYYYY(dateString: string | Date | undefined): string | undefined {
  
  if (!dateString) {
    return undefined;
  }

  const interviewDate = new Date(dateString);
  const day = interviewDate.getDate().toString().padStart(2, '0');
  const month = (interviewDate.getMonth() + 1).toString().padStart(2, '0');
  const year = interviewDate.getFullYear().toString();
  return `${day}-${month}-${year}`;
}

