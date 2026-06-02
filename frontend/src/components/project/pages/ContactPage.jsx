function ContactPage() {
  return (
    <section id="contact-page">
      <div className="container"><div className="bg"><div className="row"><div className="col-sm-12"><h2 className="title text-center">Contact <strong>Us</strong></h2></div></div><div className="row"><div className="col-sm-8"><div className="contact-form"><input type="text" className="form-control" placeholder="Name" /><input type="email" className="form-control" placeholder="Email" /><textarea className="form-control" rows="8" placeholder="Message" /><button className="btn btn-primary">Submit</button></div></div></div></div></div>
    </section>
  )
}

export default ContactPage
