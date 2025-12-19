import { Layout as AntLayaut } from 'antd'; /// переименовали для того чтобы название с компонентом не пересекалось

import Header from '../header';

import styles from './index.module.css';

type Props = {
  children: React.ReactNode;
};

const Layout: React.FC<Props> = ({ children }) => {
  return (
    <div className={styles.main}>
      {/* Header  у нас будет везде где мы будем использовать эту обертку */}
      <Header />
      <AntLayaut.Content style={{ height: '100%' }}>
        {children}
      </AntLayaut.Content>
    </div>
  );
};

export default Layout;
