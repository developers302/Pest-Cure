/** Certificates — files in /public/pcl/pcl/ */

const BASE = '/pcl/pcl'

function cert(file, title) {
  return {
    title,
    src: `${BASE}/${encodeURIComponent(file)}`,
  }
}

export const certificates = [
  cert('ISO 90012015 Certified Organization.png', 'ISO 9001:2015 Certified Organization'),
  cert('IPCA Membership Certificate.png', 'IPCA Membership Certificate'),
  cert('HACCP.png', 'HACCP'),
  cert('Government License.png', 'Government License'),
  cert('Bayer Partnership Certificate.png', 'Bayer Partnership Certificate'),
  cert('CSIR Training Certifcate.png', 'CSIR Training Certificate'),
  cert('APMA.png', 'APMA'),
  cert('PMPWAM.png', 'PMPWAM'),
]
