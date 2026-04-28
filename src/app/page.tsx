import TopBar from '@/components/TopBar';
import NoticeBar from '@/components/NoticeBar';
import Footer from '@/components/Footer';
import ContentForm from '@/components/ContentForm';

export default function Home() {
  return (
    <div className="shell">
      <TopBar />
      <div className="main">
        <NoticeBar />
        <ContentForm />
      </div>
      <Footer />
    </div>
  );
}
