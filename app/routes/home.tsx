import type { Route } from "./+types/home";
import Lightfall from "../components/Lightfall.jsx"
import GlassButton from "~/components/button";
import { useEffect, useState } from "react";
import axios from "axios"
import Loader from "~/components/loader";

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "Public IP " },
    { name: "description", content: "Welcome to React IP Finder!" },
  ];
}

type resT = {
  ip: string
}

export default function Home() {

  const [data, setData] = useState<resT | null>(null)
  const [err, setErr] = useState<boolean>(false)
  const [loading, setLoading] = useState<boolean>(true)

  useEffect(() => {
    fetchIp()
  }, [])

  async function fetchIp() {
    setLoading(true)
    setData(null)
    setErr(false)
    try {
      const res = await axios.get<resT>("https://api.ipify.org/?format=json")
      setData(res.data)
    } catch (error) {
      setErr(true)
    } finally {
      setLoading(false)
    }
  }


  return (
    <div>
      <div className="h-screen ">


        <div style={{ width: '100%', height: "100%", position: 'relative' }} >
          {/* @ts-ignore */}
          <Lightfall />
        </div>

        <div className="ipDiv">
          <div className="h-full flex gap-4 flex-col items-center">

            <div>Your public ip is</div>
            <h1 className="text-8xl">{
              loading ? <Loader /> :
                err ? "Something went wrong" : data?.ip
            }</h1>
            <GlassButton
              variant="bold"
              size="sm"
              onClick={fetchIp}
            >
              Refresh IP
            </GlassButton>

          </div>
        </div>


      </div>
    </div>
  )
}
