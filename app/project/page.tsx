'use client'

import React, { useEffect, useState } from 'react'

interface ItemsApiProps {
  id: number
  name: string
  url: string         // você usava `url` no JSX original; se quiser o link da página do repo, use `html_url`
  created_at: string
}

export default function Project() {
  const [itemsApi, setItemsApi] = useState<ItemsApiProps[]>([])

  useEffect(() => {
    const abortController = new AbortController()

    async function getGitHubAPI() {
      try {
        const res = await fetch('https://api.github.com/users/pauloteixeira01/repos', {
          signal: abortController.signal,
        })
        if (!res.ok) throw new Error(`Failure with status: ${res.status}`)
        const data = await res.json()
        setItemsApi(data)
      } catch (e) {
        console.log(e)
      }
    }

    getGitHubAPI()
    return () => abortController.abort()
  }, [])

  return (
    <div className="h-[calc(100vh-100px)] flex items-center justify-center">
      <div
        className="
          w-[1120px] h-full flex items-center justify-center p-5
          max-[600px]:p-[5px]
        "
      >
        <ul
          className="
            h-full overflow-x-auto
            scrollbar-custom
          "
        >
          {itemsApi.map((item) => (
            <li
              key={item.id}
              className="
                flex flex-col text-left break-words
                mt-[10px] mx-[10px] mb-[20px] gap-[5px]
                rounded-[10px] p-[10px]
                border border-gray-400 shadow-md
                max-[760px]:text-[13px]
              "
            >
              <strong className="font-bold">{item.name.toUpperCase()}</strong>

              {/* Se quiser o link público do repo, troque `item.url` por `item.html_url` */}
              <span className="block">URL: {item.url}</span>

              <span className="block">
                Data Criação:{' '}
                {Intl.DateTimeFormat('pt-BR').format(new Date(item.created_at))}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
