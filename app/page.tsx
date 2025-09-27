"use client";

import { Badge, Button, Card, CardSection, Center, Group, Image, Text } from "@mantine/core";
import { useRouter } from "next/navigation";

export default function HomePage() {
  let router = useRouter();

  function goToAbout() {
    router.push('/clusters');
  }

  return <Center style={{
    height: '100vh',
  }}>
    <Card shadow="sm" padding="lg" radius="md" withBorder>
      <CardSection>
        <Image
          src="https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/images/bg-8.png"
          height={160}
          alt="Norway"
        />
      </CardSection>

      <Group justify="space-between" mt="md" mb="xs">
        <Text fw={500} style={{fontSize: 40}}>Kebaktian Padang 2025</Text>
        <Badge color="pink">Album foto</Badge>
      </Group>

      <Text size="sm" c="dimmed">
        Anda dapat memilih foto-foto yang tersedia selama acara
      </Text>

      <Button color="blue" fullWidth mt="md" style={{
        height: 100
      }} radius="md"
        onClick={goToAbout}>
        <Text size="lg" fw={"bold"}>Klik untuk mulai memilih</Text>
      </Button>
    </Card>
  </Center>;
}
