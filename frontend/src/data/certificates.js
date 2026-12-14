/** Certificates — files in /public/pcl/pcl/ */

const BASE = '/pcl/pcl'

function cert(file, title) {
  return {
    title,
    src: `${BASE}/${file}`,
  }
}

export const certificates = [
  cert('iso-90012015-certified-organization.png', 'ISO 9001:2015 Certified Organization'),
  cert('ipca-membership-certificate.png', 'IPCA Membership Certificate'),
  cert('haccp.png', 'HACCP'),
  cert('bayer-partnership-certificate.png', 'Bayer Partnership Certificate'),
  cert('csir-training-certifcate.png', 'CSIR Training Certificate'),
  cert('apma.png', 'APMA'),
  cert('pmpwam.png', 'PMPWAM'),
]
