import { Layout, Row, Col, Typography, List, Button, Progress } from 'antd';
import { DownloadOutlined } from '@ant-design/icons';
import inriverLogo from '/assets/images/inriver-logo.png';
import qrcode from '/assets/images/qr-code.png';
import './App.css';

const { Header, Content, Footer } = Layout;
const { Title, Text } = Typography;

function App() {
  const productData = [
    { label: 'SKU', value: 'DPP-001-2024' },
    { label: 'Product Name', value: 'Sustainable Cotton T-Shirt' },
    { label: 'Product Description', value: 'Eco-friendly 100% organic cotton t-shirt with sustainable production methods' },
  ];

  const materialComposition = [
    { label: 'Organic Cotton', value: '95%' },
    { label: 'Elastane', value: '5%' },
    { label: 'Recycled Polyester', value: '0%' },
  ];

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header className="header">
        <div className="logo">
          <img src={inriverLogo} alt="Inriver" width={100}  />
        </div>
      </Header>
      
      <Content className="content">
        <div className="container">
          {/* Main Product Info Section */}
          <Row align="top" gutter={[24, 24]} className="main-section">
            <Col xs={24} md={8} className="qr-section">
              <img src={qrcode} alt="QR Code" className="qr-code" width={250}/>
            </Col>
            <Col xs={24} md={16}>
              <Title level={2} className="primary-color">Digital Product Passport</Title>
              <List
                size="large"
                dataSource={productData}
                renderItem={(item) => (
                  <List.Item>
                    <Text strong>{item.label}:</Text> <Text>{item.value}</Text>
                  </List.Item>
                )}
                className="product-info"
              />
              <Button 
                type="primary" 
                size="large" 
                icon={<DownloadOutlined />}
                className="download-btn"
              >
                Download QR
              </Button>
            </Col>
          </Row>

          <div className="divider" />

          {/* Export Button */}
          <Row justify="end" className="export-section">
            <Col>
              <Button type="primary" size="large">
                Export JSON
              </Button>
            </Col>
          </Row>

          {/* Material Composition Card */}
          <Row className="material-section">
            <Col span={24}>
              <div className="material-card">
                <Row gutter={[24, 0]}>
                  <Col xs={24} md={16}>
                    <div className="card-content">
                      <Title level={3}>Material Composition</Title>
                      <List
                        dataSource={materialComposition}
                        renderItem={(item) => (
                          <List.Item>
                            <Text strong>{item.label}:</Text> <Text>{item.value}</Text>
                          </List.Item>
                        )}
                      />
                    </div>
                  </Col>
                  <Col xs={24} md={8}>
                    <div className="progress-section">
                      <Progress
                        type="circle"
                        percent={70}
                        size={130}
                        format={(percent) => (
                          <div className="progress-text">
                            <div className="percentage">{percent}%</div>
                            <div className="label">Complete</div>
                          </div>
                        )}
                        strokeColor="#0b2d6e"
                      />
                    </div>
                  </Col>
                </Row>
              </div>
            </Col>
          </Row>
        </div>
      </Content>

      <Footer className="footer">
        <Text type="secondary">Created by team DPP · InRiver · Mindcraft-2 © 2025</Text>
      </Footer>
    </Layout>
  );
}

export default App;
