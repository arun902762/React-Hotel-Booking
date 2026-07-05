import { useLocation } from "react-router-dom"

export default function NotFound() {
      const { pathname } = useLocation()
      return (
            <>
                  <h1>Page not Found at {pathname} </h1>
            </>
      )
}