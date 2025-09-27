"use client";

import { Button, Center, Text } from "@mantine/core";
import classes from "./AboutPage.module.css";
import { ArrowLeft } from "tabler-icons-react";
import { useRouter } from "next/navigation";

function AboutPage() {
  let router = useRouter();
  function goBackHome(){
    router.push('/');
  }

  let data = [
    {
      title: "Kebaktian Padang 2025",
      stats: "About",
      description:
        "Website ini dibuat oleh Guru Sekolah Minggu \n HKBP Kebayoran Lama",
    },
  ];
  const stats = data.map((stat) => (
    <div key={stat.title} className={classes.stat}>
      <Text className={classes.count}>{stat.stats}</Text>
      <Text className={classes.title}>{stat.title}</Text>
      <Text className={classes.description}>{stat.description}</Text>
    </div>
  ));
  return (
    <Center style={{ height: "100vh" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div
          style={{
            display: "flex",
          }}
        >
          <Button variant="transparent" onClick={goBackHome}>
            <ArrowLeft />
            <Text>Kembali ke beranda</Text>
          </Button>
        </div>
        <div className={classes.root}>{stats}</div>
      </div>
    </Center>
  );
}

export default AboutPage;
