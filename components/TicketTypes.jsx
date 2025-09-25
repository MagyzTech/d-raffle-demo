import React from 'react'


const TicketTypes = ({ticketType, setTicketType}) => {

    const SelectButton = ({name})=>{
        if(ticketType === name){
            return (
              <button className="border border-[#5328d7] bg-[#5328d7] text-white px-6 py-1 text-sm uppercase rounded-[7px] transition-all hover:bg-[#5328c3]">
                Selected
              </button>
            );
        }
        return (
          <button type="button" onClick={() => setTicketType(name)} className="border border-[#5328d7] bg-white text-[#5328d7] px-6 py-1 text-sm uppercase rounded-[7px] transition-all hover:bg-slate-200">
            Select
          </button>
        );
        
    }

    const TypeCard = ({name, type, text, headingTextColor, ticketColor, ticketTypeClassName})=>{
      return(
          <li className="flex flex-col bg-white transition-all hover:shadow-md" style={{borderColor: ticketType === type ? "#5328d7" : "#ccc"}}>
            <div type="button" className={`ticket_v2 ${ticketTypeClassName}`}>
              <div>
                <h4 className="text-win" style={{color: headingTextColor}}>WIN</h4>
                <h2 className='ticke-text' style={{color: ticketColor}}>
                  <span className="block text-[18px] sm:text-[24px] leading-[20px] sm:leading-[28px]">{text}</span>
                  {name}
                </h2>
              </div>
            </div>
            <div className="mt-4 flex justify-center">
              <SelectButton name={type} />
            </div>
        </li>
      )
    }
  return (
    <div>
      <ul className="ticketTypes">
        <TypeCard
          name="Dubai"
          type="dubai"
          text="A trip to"
          headingTextColor="#AAF2FF"
          ticketColor="#F6EEFF"
          ticketTypeClassName="ticket-dubai"
        />
        <TypeCard
          name="Land"
          type="land"
          text="A plot of"
          headingTextColor="#FEE8C7"
          ticketColor="#F6EEFF"
          ticketTypeClassName="ticket-land"
        />
        <TypeCard
          name="NAIRA"
          type="cash"
          text="1 Million"
          headingTextColor="#1D6855"
          ticketColor="#000000"
          ticketTypeClassName="ticket-cash"
        />
      </ul>
    </div>
  );
}

export default TicketTypes