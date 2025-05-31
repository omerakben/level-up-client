'use client';

// any component that uses useAuth needs this because if a component directly imports useAuth, it needs to be a client component since useAuth uses React hooks.

import { signOut } from '@/utils/auth'; // anything in the src dir, you can use the @ instead of relative paths
import { useAuth } from '@/utils/context/authContext';
import { useRouter } from 'next/navigation'; // For navigation
import { Button, Card, Col, Container, Row } from 'react-bootstrap'; // Added Container, Row, Col, Card

function Home() {
  const { user } = useAuth();
  const router = useRouter();

  // Display a loading message or a redirect if the user is not yet available
  if (!user || !user.fbUser) {
    // This page should ideally be protected by ViewDirector or similar
    // For now, let's show a simple loading or a prompt to sign in if not redirected
    return (
      <div className="text-center" style={{ marginTop: '50px' }}>
        <p>Loading user information... If you are not redirected, please sign in.</p>
        {/* Optionally, add a sign-in button if ViewDirector doesn't handle it */}
      </div>
    );
  }

  return (
    <Container className="text-center mt-5">
      <Row className="justify-content-md-center">
        <Col md={8}>
          <Card className="p-4">
            <Card.Body>
              <Card.Title as="h1" className="mb-4">
                Welcome back, {user.fbUser.displayName}!
              </Card.Title>
              {user.bio && <Card.Text className="mb-4">Your Bio: {user.bio}</Card.Text>}

              <Row className="gy-3 gx-3 justify-content-center mb-4">
                <Col xs={12} md={5}>
                  <Button variant="primary" size="lg" className="w-100" onClick={() => router.push('/events')}>
                    View Events
                  </Button>
                </Col>
                <Col xs={12} md={5}>
                  <Button variant="success" size="lg" className="w-100" onClick={() => router.push('/games')}>
                    Browse Games
                  </Button>
                </Col>
              </Row>

              <Button variant="danger" type="button" size="lg" onClick={signOut}>
                Sign Out
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default Home;
