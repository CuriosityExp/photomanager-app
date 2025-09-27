import styles from "../../ClustersPage.module.css";
import ClusterDisplay from "../../../../components/ClusterDisplay";
// 1. Import your new Client Component
import ClusterDetailHeader from "../../../../components/ClusterDetailHeader"; 
import { notFound } from "next/navigation";

// This function remains unchanged, it runs on the server
async function getClusterData(id) {
  try {
    const res = await fetch(`http://localhost:3000/api/clusters/${id}`, {
      cache: "no-store",
    });
    if (!res.ok) return null;
    return res.json();
  } catch (error) {
    console.error("Failed to connect to the backend", error);
    return null;
  }
}

// This remains a Server Component
export default async function ClusterDetailPage({ params }) {
  const { id } = params;
  const clusterData = await getClusterData(id);

  if (!clusterData) {
    // A simpler way to call notFound in the App Router
    notFound();
  }

  // The 'goBackCluster' function and any 'router' logic are now gone from this file.

  return (
    <main className={styles.container}>
      {/* 2. Render the interactive header component here */}
      <ClusterDetailHeader />

      <ClusterDisplay clusterData={clusterData} />
    </main>
  );
}