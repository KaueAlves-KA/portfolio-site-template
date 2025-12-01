export const Footer=()=>{
  return <footer className="py-10 px-4 bg-card relative border-t text-secondary border-border mt-10 pt-8 flex flex-col justify-center items-center">
    <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} Developed by Kaue All rights reserved.</p>
    <p>
      Credits to the developer who created the template I used as base:
      <a href="https://www.youtube.com/@developmentbyola" className="text-primary" target="_blank"> Development by ola</a>
    </p>
  </footer>
}