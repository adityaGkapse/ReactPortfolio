import React from 'react';
import { Card, Row, Col, Button, Dropdown, Menu } from 'antd';
import { Container } from 'react-bootstrap';

const UserProfile = () => {
  const manageMenu = (
    <Menu>
      <Menu.Item key="1">Add New Address</Menu.Item>
      <Menu.Item key="2">Manage All</Menu.Item>
    </Menu>
  );

  // Common style for cards
  const cardStyle = {
    background: 'whitesmoke',
    height: '100%',
  };

  return (
    <Container style={{ padding: '40px 100px' }}>
      {/* Account Info */}
      <h4>Account Information</h4>
      <Row gutter={[16, 16]}>
        <Col xs={24} md={12}>
          <Card title="CONTACT INFORMATION" bordered style={cardStyle}>
            <h4>Aditya K</h4>
            <h4>adityakapse887@gmail.com</h4>
            <Button type="link">Edit</Button>
            <Button type="link">Change Password</Button>
          </Card>
        </Col>
        <Col xs={24} md={12}>
          <Card title="NEWSLETTERS" bordered style={cardStyle}>
            <h4>You aren’t subscribed to our newsletter.</h4>
            <Button type="link">Edit</Button>
          </Card>
        </Col>
      </Row>

      {/* Two Step Authentication */}
      <h4 style={{ marginTop: 40 }}>Two Step Authentication</h4>
      <Row gutter={[16, 16]}>
        <Col xs={24} md={12}>
          <Card title="AUTHENTICATION APP" bordered style={cardStyle}>
            <Button type="primary">REGISTER</Button>
          </Card>
        </Col>
        <Col xs={24} md={12}>
          <Card title="INFORMATION" bordered style={cardStyle}>
            <h4>
              Two Step Authentication adds a security layer to secure your
              account. Authenticator App will give you OTP to login your account.
            </h4>
          </Card>
        </Col>
      </Row>

      {/* Address Book */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 40 }}>
        <h4>Address Book</h4>
        <Dropdown overlay={manageMenu} placement="bottomRight">
          <Button type="link">Manage Addresses</Button>
        </Dropdown>
      </div>
      <Row gutter={[16, 16]}>
        <Col xs={24} md={12}>
          <Card title="DEFAULT BILLING ADDRESS" bordered style={cardStyle}>
            <h4>Aditya K</h4>
            <h4>mikado</h4>
            <h4>1921 Ryan Road</h4>
            <h4>San Jose, California, 95131</h4>
            <h4>United States</h4>
            <h4>T: (646) 726-2562</h4>
            <Button type="link">Edit Address</Button>
          </Card>
        </Col>
        <Col xs={24} md={12}>
          <Card title="DEFAULT SHIPPING ADDRESS" bordered style={cardStyle}>
            <h4>Aditya K</h4>
            <h4>mikado</h4>
            <h4>1921 Ryan Road</h4>
            <h4>San Jose, California, 95131</h4>
            <h4>United States</h4>
            <h4>T: (646) 726-2562</h4>
            <Button type="link">Edit Address</Button>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default UserProfile;
