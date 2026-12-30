import Header from "./Header"


const Layout=({children}: {children: React.ReactNode})=>{
    return <div className="bg-linear-to-br from-background to-muted">
     <Header/>
        <main className="container min-h-screen mx-auto px-4 py-8">
            {children}
        </main>
        <footer className="border-t backdrop-blur py-12 supports-backdrop-filter:bg-background/60">
            <div className="container mx-auto px-4 text-center text-gray-400">
              <p>Made with ❤️</p>
            </div>
        </footer>
        </div>
}

export default Layout