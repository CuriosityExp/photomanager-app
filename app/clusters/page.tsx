import Image from 'next/image';
import Link from 'next/link';
import styles from './ClustersPage.module.css';

// --- JSDoc Type Definitions ---
/**
 * @typedef {object} ImageType
 * @property {number} id
 * @property {string} file_path
 */

/**
 * @typedef {object} Cluster
 * @property {number | string} cluster_id
 * @property {number} representative_face_id
 * @property {ImageType} images
 * @property {ImageType[]} images_cluster
 */


// --- Data Fetching Function ---
/**
 * Fetches and returns an array of clusters.
 * @returns {Promise<Cluster[]>}
 */
async function getClusters() {
  try {
    const res = await fetch('http://localhost:3000/api/filter', { cache: 'no-store' });
    if (!res.ok) {
      console.error('Failed to fetch clusters from the API');
      return [];
    }
    const response = await res.json();
    return Object.values(response.data.data || {});
  } catch (error) {
    console.error('Error connecting to the API:', error);
    return [];
  }
}

// --- The Page Component ---
export default async function ClustersPage() {
  /** @type {Cluster[]} */ // <-- This tells TypeScript the type of the 'clusters' array
  const clusters = await getClusters();

  // ... (rest of the component is the same)
  return (
    <main className={styles.container}>
      <h1 className={styles.title}>All Photo Clusters</h1>
      <div className={styles.grid}>
        {clusters.map((cluster) => { // <-- The error on 'cluster' will now be gone
          const faceIdForThumbnail = cluster.cluster_id;
          if (!faceIdForThumbnail) return null;
          const thumbnailUrl = `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/thumbnail/${faceIdForThumbnail}`;
          return (
            <Link 
              key={cluster.cluster_id} 
              href={`/clusters/detail/${cluster.cluster_id}`}
              className={styles.card}
            >
              <Image
                src={thumbnailUrl}
                alt={`Thumbnail for Cluster ${cluster.cluster_id}`}
                width={300}
                height={300}
                className={styles.cardImage}
              />
              <div className={styles.cardContent}>
                <h2>Cluster {cluster.cluster_id}</h2>
                <p>{cluster.images_cluster.length} Photos</p>
              </div>
            </Link>
          );
        })}
      </div>
    </main>
  );
}