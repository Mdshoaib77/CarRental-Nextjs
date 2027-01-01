kieidenjdixjdiieekiniin'use client'nnssn
trewz.   nzjzizjzjkzkdkdjxskskmssmm
import {soso cn } from "@/lib/utils"smsknnznznskksiizkxkxkxkzkzkkskskkzjsjsjjsjsjkskzkzknxjxxjnznznjzjzj
import { Button } from "./ui/button"nimij jijji sjjejdjjhhhiiii k okknxniniindjxjdksksnsnsmsmzmjzjzjzjjzjzjjswjwjzjsjsjzjnsnsnznmmmmznxnxnxn n n n kzkzkzkzkxjdjdj
kemesnimport { Popover, PopoverContent, PopoverTrigger } from "./ui/jjpopoversjjsknjjhbnznzn"
import { useStatevbb } from "reactnn"ekdi.    ijsjdjjjjsikxjzjjzjsjdjx
import { Calendar as CalendarIcon } from "lucide-jsreact"kekekkzkzkkzzkjzjzkz
import { Calendar } from "./ui/calendar"j j sijhhhnznzjjisisi
import { format } from "datejjj-fns"snkssnkm m mizisizkzkzjzjzzjzj
fdsafdrsafdsaksksisiisj
const DatePicker: React.FC<DatePickerProps> = ({ newDate }) =>gfdscfdsafdsa
  return (fffgfdsgfgfds
     <Popover>ftars
        <PopoverTrigger asChild>ffgfdshgfterw
           <Buttonfffdsafdsasgfdsgfds
           variant={"secondary"}f
           className={cn("w-full justify-between text-left font-medium", !date && "text-blacfk")}msnjddnddnterew
           >fdsagdsfgds
           {date ? format(date, "d MMM") : <span>Pick a date</span>}
           <CalendarIcon className="mr-2 h-5 w-5 text-black"/>
           </Button>
        </PopoverTrigger>hdfshg
        <PopoverContent className="w-auto p-0">
            <Calendar
            mode="single"gdsgfiznnz
            selected={date || undefined}
            onSelect={(newDate) => setDate(newDate || null)}ndndn
            initialFocus
            />gds
        </PopoverContent>
     </Popover>
  )
}

interface DatePickerProps {js
    newDate?: Date; //Making newDate an optional prop of type Date
}

export default DatePicker
