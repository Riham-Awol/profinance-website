import { Menu, Layout } from 'antd';
import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { DollarOutlined } from '@ant-design/icons';

const { Header } = Layout;

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const location = useLocation();
  const [current, setCurrent] = useState(location.pathname);

  useEffect(() => {
    setCurrent(location.pathname);
  }, [location.pathname]);

  // Custom styles for Menu to remove the default blue bottom border on hover and selected
  const menuStyleOverrides = {
    borderBottom: 'none',
    background: 'transparent',
    flex: '1',
    justifyContent: 'flex-end',
  };

  // Inline style for Menu.Item to remove underline/border on hover and active
  // Ant Design applies a blue border-bottom on .ant-menu-item-selected and hover by default
  // So we override those using CSS selectors injected with a <style> tag inside the component
  return (
    <>
      <style>
    {`
      .ant-menu-horizontal > .ant-menu-item,
      .ant-menu-horizontal > .ant-menu-item:hover,
      .ant-menu-horizontal > .ant-menu-item:focus,
      .ant-menu-horizontal > .ant-menu-item-selected,
      .ant-menu-horizontal > .ant-menu-item-active {
        border-bottom: none !important;
        box-shadow: none !important;
      }

      .ant-menu-horizontal > .ant-menu-item::after {
        border-bottom: none !important;
        box-shadow: none !important;
        content: none !important;
      }
    `}
  </style>


      <Header
        style={{
          background: '#ffffff',
          padding: '0 2rem',
          position: 'sticky',
          top: 0,
          zIndex: 1000,
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            height: '100%',
            flexWrap: 'wrap',
          }}
        >
          <div
            style={{
              fontSize: '1.5rem',
              fontWeight: 'bold',
              color: '#000',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
            }}
          >
            <DollarOutlined style={{ color: '#d4aa00', fontSize: '1.5rem' }} />
           ProFinance
          </div>
          <Menu
            mode="horizontal"
            selectedKeys={[current]}
            style={menuStyleOverrides}
          >
            {navItems.map((item) => (
              <Menu.Item
                key={item.path}
                style={{
                  background: 'transparent',
                  color: current === item.path ? '#d4aa00' : '#4a4a4a',
                  fontWeight: current === item.path ? '600' : '400',
                }}
              >
                <Link
                  to={item.path}
                  style={{
                    color: current === item.path ? '#d4aa00' : '#4a4a4a',
                    textDecoration: 'none',
                  }}
                >
                  {item.label}
                </Link>
              </Menu.Item>
            ))}
          </Menu>
        </div>
      </Header>
    </>
  );
}
