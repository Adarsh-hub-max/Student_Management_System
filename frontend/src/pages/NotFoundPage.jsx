import { Link } from 'react-router-dom';
export default function NotFoundPage() { return <div className="not-found"><span>404</span><h1>We can’t find that page.</h1><Link to="/">Go to your dashboard</Link></div>; }
