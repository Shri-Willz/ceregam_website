import type { Metadata } from 'next'; import './globals.css'; import {Header,Footer} from '../components/site';
export const metadata:Metadata={title:'Ambattur Ceragem | Daily Health Management',description:'Explore Ambattur Ceragem, its products, demonstrations and visitor experience.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><Header/>{children}<Footer/></body></html>}
