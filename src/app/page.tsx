import React from 'react'
import Card from './components/Card'
import Counter from './components/Counter'
import GameList from './components/GameList'

async function GetPosts() {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "GET"
    })

    const data = await response.json()
    return data
}

type Post = {
    userId: number,
    id: number,
    title: string,
    body: string
}

export default async function page() {
    const posts:Post[] = await GetPosts()
    const sortedPosts = posts.slice(0, 3)
    return (
    <div className='ml-2'>
        <Card title="goog" desc='ohhhhhhhh'></Card>
        {sortedPosts.map(post=> (
            <div key={post.id}>
                <h1 className='mt-4'>{post.title}</h1>
                <p>{post.body}</p>
            </div>
        ))}

        <Counter></Counter>
        <GameList></GameList>
    </div>
  )
}