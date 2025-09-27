"use client"; // <-- 1. This directive marks it as a Client Component

import { useRouter } from 'next/navigation'; // <-- 2. Import useRouter from next/navigation
import { Button, Text } from '@mantine/core'; // Assuming you use Mantine for Button/Text
import { ArrowLeft } from 'tabler-icons-react'; // Assuming you use Tabler Icons

export default function ClusterDetailHeader() {
  const router = useRouter(); // <-- 3. Get the router instance inside the Client Component

  // 4. Use router.back() for a better user experience.
  // It takes the user to the exact page they came from.
  const goBack = () => {
    router.back();
  };

  return (
    <div style={{ display: "flex", marginBottom: '2rem' }}>
      <Button variant="transparent" onClick={goBack}>
        <ArrowLeft />
        <Text>Kembali</Text> {/* Simplified the text a bit */}
      </Button>
    </div>
  );
}