import Image from 'next/image';
import PropTypes from 'prop-types';
import { createImageUrl } from '@/lib/utils';

const ClusterDisplay = ({ clusterData }) => {
  if (!clusterData) {
    return <div>No cluster data provided.</div>;
  }
  
  const clusterImages = clusterData.images_cluster;

  return (
    <div>
      <h1 style={{ marginTop: '2rem' }}>Images in Cluster {clusterData.cluster_id}</h1>
      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', justifyContent: 'center' }}>
        {clusterImages.map(image => {
          const imageUrl = createImageUrl(image.file_path);
          // --- NEW LINE: Extract the filename from the path ---
          const fileName = image.file_path.split(/[\\/]/).pop();

          return (
            <div key={image.id} style={{ textAlign: 'center' }}>
              <Image
                src={imageUrl}
                alt={image.file_path}
                width={400}
                height={300}
                style={{ objectFit: 'cover', borderRadius: '8px' }}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              {/* --- NEW LINE: Display the filename below the image --- */}
              <p style={{ marginTop: '8px', fontSize: '14px', color: '#333' }}>
                {fileName}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ... (your propTypes definition remains the same)

export default ClusterDisplay;