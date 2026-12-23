import anatom from '../assets/certificates/anatom-ar.jpg'
import cyberops from '../assets/certificates/cyberops.webp'
import cybersecurity from '../assets/certificates/cybersecurity.webp'
import dataScience from '../assets/certificates/science-en.webp'
import enterprise from '../assets/certificates/enterprise.webp'
import java from '../assets/certificates/java.webp'
import networking from '../assets/certificates/networking.webp'
import { identity } from './portfolio'

const cisco = 'Cisco Networking Academy'
const ciscoRatio = 1804 / 1204

export const award = { id: 'anatom', image: anatom, ratio: 1267 / 712, issuer: identity.institution, year: '2025' } as const

export const courses = [
  { id: 'cyberops', image: cyberops, ratio: ciscoRatio, issuer: cisco, year: '2026' },
  { id: 'dataScience', image: dataScience, ratio: 1980 / 1530, issuer: cisco, year: '2025' },
  { id: 'java', image: java, ratio: 1840 / 1301, issuer: 'Código Facilito', year: '2022' },
  { id: 'enterprise', image: enterprise, ratio: ciscoRatio, issuer: cisco, year: '2025' },
  { id: 'networking', image: networking, ratio: ciscoRatio, issuer: cisco, year: '2025' },
  { id: 'cybersecurity', image: cybersecurity, ratio: ciscoRatio, issuer: cisco, year: '2025' },
] as const

export type Certificate = typeof award | (typeof courses)[number]
