import FinalView from '@/app/components/fullview'
import Header from './components/header'

export default function Home() {
  return (
    <div className="flex flex-col h-full w-full items-center justify-start font-sans dark:bg-black">
      <Header />
      <h1 className="font-black text-xl pb-10">Market Mover</h1>
      <FinalView />
    </div>
  );
}
