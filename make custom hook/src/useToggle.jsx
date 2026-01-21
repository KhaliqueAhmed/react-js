import { useState } from "react";

function useToggle(defaultV){
    const [value, setValue]=useState(defaultV);
    
    function toggleValue(val){
        if(typeof val!='boolean'){
            setValue(!value);
        }
        else{
            setValue(val);
        }

        
    }
    return [value,toggleValue]
}

export default useToggle;

/**"Toggle heading" button → toggleValue() run hota hai bina argument ke → ye current value ko ulta kar deta hai.

Agar pehle true tha to false ho jaayega.

"Hide heading" button → toggleValue(false) call hota hai → directly false set hota hai.

"Show heading" button → toggleValue(true) call hota hai → directly true set hota hai.
 */