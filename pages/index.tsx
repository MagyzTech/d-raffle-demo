
import Layout from "../components/Layout";
import Center from './../components/Center';
// import { XIcon } from "@heroicons/react/outline";
import  { useAuthContext } from "../context/AuthContext";
export default function Home() {
  const title = "D-Raffles || Welcome to the home of huge winnings";
  const {delayInfo, observe, setDelayInfo} = useAuthContext()



  // const setObsever = async() =>{
  //   setDelayInfo(false)
  //   await observe()
  // }
  return (
    <div className="bg-gray-800">
    <Layout title={title}>
    <Center />
    
    </Layout>
    
    

    {/* {delayInfo && <div className="fixed w-full h-full z-[999] top-0 left-0 flex justify-center items-center">
      <div className="w-full top-0 left-0 absolute bg-black/80 h-full cursor-pointer" onClick={() => setObsever()}></div>
      <div className="relative z-10 overflow-auto  w-[95vw] lg:w-[700px] max-h-[90vh]">
        <div className="mb-1 relative text-right">
          <button type="button" className="mb-2">
            <XIcon width={20} height={20} onClick={() => setObsever()} color="white" />
          </button>
        </div>
        <div className="relative bg-slate-800 w-full overflow-hidden rounded p-4 lg:p-10" >
          <h3 className="text-[1.5rem] font-bold lg:text-[2.5rem] text-white ">Great news!💃🏾</h3>
          <div className="text-slate-400">
            <h3 className="text-slate-300 mb-2 font-semibold text-[17px]">Dear D-Rafflers,</h3>
            <h4 className="text-slate-400 mb-1">Good luck wishes to you all.</h4>
            <p className="mb-3 text-slate-200 text-[14px]">We want to move to the next stage of our games, since our trial month is coming to an end on the 6th of July. </p>
            <p className="mb-3 text-slate-200 text-[14px]">We are happy to announce that our first ever Dubai Draw wll be coming up on the 10th of July. Great news right?.</p>
            <div className="mt-1 text-slate-200">
              <p>In this draw, 1 lucky winner will be getting the Dubai full package.</p>
              <p className="mb-3 font-semibold text-lg text-[#adc823]">A one week all expenses paid trip to Dubai Plus 500k.</p>
              <p>So, buy tickets, try to win our 5k, 20k and the Dubai draws from now on. </p>
              <p className="p-3 rounded-sm bg-slate-900 text-[#bab249] my-3">
                <span className="font-bold">NOTE</span> All tickets previously bougth since on the 6th of June to the 10th of July are elligible to enter for the Dubai draw on the 10th. 
              </p>
              <p className="text-slate-300 text-[14px]">
                Keep buying tickets to increase your chances of winning and we say GOOD LUCK to you all. 
              </p>
              <p className="text-xs text-slate-400 mt-4 font-semibold">D-Raffles, your home of huge winnings.</p>
              
            </div>
            
          </div>
         
        </div>
      </div>
    </div>} */}
    
  </div>
  )
}


