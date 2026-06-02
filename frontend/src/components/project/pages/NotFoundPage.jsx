function NotFoundPage() {
  return (
    <div className="container text-center">
      <div className="logo-404">
        <a href="/"><img src="/eshopper/images/home/logo.png" alt="logo" /></a>
      </div>
      <div className="content-404">
        <img src="/eshopper/images/404/404.png" className="img-responsive" alt="404" />
        <h1><b>OPPS!</b> We Couldn&apos;t Find this Page</h1>
        <p>Uh... So it looks like you broke something. The page you are looking for has vanished.</p>
        <h2><a href="/">Bring me back Home</a></h2>
      </div>
    </div>
  )
}

export default NotFoundPage
