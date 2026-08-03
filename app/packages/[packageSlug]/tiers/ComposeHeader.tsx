"use client"

import Header from "@/components/Header"

function ComposeHeaderTier() {
  return (
    <Header 
    appendClassName="pt-15 bg-gray3 pb-20"
    title="Tier Package" 
    back={{ historyBack: true }}
    more= {{ display: true, onClick: () => {} }}
    thumbsUp= {{ display: false }}
    />
  )
}

export default ComposeHeaderTier