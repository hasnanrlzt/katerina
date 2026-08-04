"use client"

import Header from "@/components/Header"

function ComposeHeader() {
  return (
    <Header 
    appendClassName="pt-15 bg-gray3 pb-20"
    title="Your Information" 
    back={{ historyBack: true }}
    more= {{ display: true, onClick: () => {} }}
    thumbsUp= {{ display: false }}
    />
  )
}

export default ComposeHeader