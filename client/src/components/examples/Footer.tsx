import Footer from '../Footer';
import { ThemeProvider } from '../ThemeProvider';

export default function FooterExample() {
  return (
    <ThemeProvider>
      <Footer onContactSubmit={(email) => console.log('Newsletter signup:', email)} />
    </ThemeProvider>
  );
}