import { useEffect, useState } from 'react'
import BigNumber from 'bignumber.js'
import { useAccount } from 'wagmi'
import { Contract } from '@ethersproject/contracts'
import { BIG_ZERO } from 'utils/bigNumber'


// Retrieve IFO allowance
const useIfoAllowance = (tokenContract: Contract, spenderAddress: string, dependency?: any): BigNumber => {
  const { address } = useAccount()
  const [allowance, setAllowance] = useState(BIG_ZERO)

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await tokenContract.allowance(address, spenderAddress)
        setAllowance(new BigNumber(res.toString()))
      } catch (e) {
        console.error(e)
      }
    }

    if (address) {
      fetch()
    }
  }, [address, spenderAddress, tokenContract, dependency])

  return allowance
}

export default useIfoAllowance
