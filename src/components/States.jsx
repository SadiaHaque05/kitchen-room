import React from 'react';
import { ScrollText } from 'lucide-react';
import {CookingPot} from 'lucide-react';
import {SquareCheck} from 'lucide-react';

const States = ({order}) => {
    return (
        // total order
        <div className='w-11\12 mx-auto py-10 grid grid-cols-1 gap-5 lg:grid-cols-3'>
             <div className="border-4 border-dotted rounded-2xl border-primary p-5 border-amber-400">
      <div className="flex flex-col lg:flex-row items-center justify-between">
        <ScrollText className="animate-pulse" color="#fcb700" size={100} />
        <div className="text-xl text-center">
          Current Orders
          <h2 className="text-6xl font-bold">{order}</h2>
        </div>
      </div>
             </div>

     {/* total cooking */}
              <div className="border-4 border-dotted rounded-2xl border-primary p-5 border-amber-400">
      <div className="flex flex-col lg:flex-row items-center justify-between">
        <CookingPot className="animate-pulse" color="#fcb700" size={100} />
        <div className="text-xl text-center">
          Current Cooking
          <h2 className="text-6xl font-bold">{0}</h2>
        </div>
      </div>
             </div>

         {/* order ready */}
              <div className="border-4 border-dotted rounded-2xl border-primary p-5 border-amber-400">
      <div className="flex flex-col lg:flex-row items-center justify-between">
        <SquareCheck className="animate-pulse" color="#fcb700" size={100} />
        <div className="text-xl text-center">
         Orders Ready
          <h2 className="text-6xl font-bold">{0}</h2>
        </div>
      </div>
             </div>
        </div>

       

        
    );
};

export default States;