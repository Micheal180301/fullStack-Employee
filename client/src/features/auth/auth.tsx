import { useCurrentQuery } from '../../app/services/auth';

// type Props = {
//   children: React.ReactNode
// }

//можно просто Props указать

const Auth = ({ children }: { children: JSX.Element }) => {
  const { isLoading } = useCurrentQuery();

  if (isLoading) {
    return <span>Загрузка</span>;
  }
  return children;
};

export default Auth;
