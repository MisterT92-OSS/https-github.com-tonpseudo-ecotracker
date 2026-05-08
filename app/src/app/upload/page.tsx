'use client';

import { InvoiceUpload } from '@/components/upload/invoice-upload';
import { useRouter } from 'next/navigation';

export default function UploadPage() {
  const router = useRouter();

  const handleUploadComplete = (invoiceId: string) => {
    // Redirect to dashboard after successful upload
    setTimeout(() => {
      router.push('/dashboard');
    }, 1500);
  };

  return (
    <main className="min-h-screen bg-background flex items-center justify-center p-4">
      <InvoiceUpload onUploadComplete={handleUploadComplete} />
    </main>
  );
}
