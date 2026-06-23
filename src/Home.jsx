import { Link, Navigate } from 'react-router';
import { Box, Typography, Button, Container, Grid } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';

const featuredProducts = [
  {
    id: 1,
    name: 'high-back bench',
    price: 9.99,
    image: 'https://images.pexels.com/photos/3757055/pexels-photo-3757055.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    id: 2,
    name: 'utopia sofa',
    price: 39.95,
    image: 'https://images.pexels.com/photos/276517/pexels-photo-276517.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    id: 3,
    name: 'entertainment center',
    price: 29.98,
    image: 'https://images.pexels.com/photos/1571432/pexels-photo-1571432.jpeg?auto=compress&cs=tinysrgb&w=600'
  }
];

const Home = () => {
  return (
    <Box sx={{ width: '100%', minHeight: '100vh', bgcolor: 'background.paper' }}>
      <Box 
        sx={{ 
          width: '100%', 
          height: '100vh', 
          display: 'flex', 
          alignItems: 'center', 
          px: { xs: 4, sm: 6, md: 16 },
          position: 'relative',
          backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('https://images.pexels.com/photos/1571432/pexels-photo-1571432.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1')",
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <Box sx={{ maxWidth: '600px', color: 'white', zIndex: 10 }}>
          <Typography 
            variant="h1" 
            sx={{ 
              fontSize: { xs: '2.5rem', sm: '3.5rem', md: '4rem' }, 
              fontWeight: 700, 
              tracking: 'tight', 
              mb: 2, 
              textTransform: 'capitalize' 
            }}
          >
            Rest, Relax, Unwind
          </Typography>
          <Typography 
            variant="h5" 
            sx={{ 
              fontSize: { xs: '1.1rem', sm: '1.3rem', md: '1.5rem' }, 
              fontWeight: 400, 
              letterSpacing: '0.1rem', 
              mb: 4, 
              color: 'grey.200' 
            }}
          >
            Embrace your choices - we do
          </Typography>
          <Button 
            component={Link} 
            to="/products" 
            variant="outlined" 
            sx={{ 
              borderColor: 'white', 
              color: 'white', 
              px: 3, 
              py: 1.2, 
              borderRadius: 1, 
              letterSpacing: '0.15rem', 
              fontSize: '0.875rem', 
              fontWeight: 500,
              textTransform: 'uppercase',
              '&:hover': {
                bgcolor: 'white',
                color: 'black',
                borderColor: 'white'
              }
            }}
          >
            show now
          </Button>
        </Box>
      </Box>

      <Container maxWidth="lg" sx={{ py: 10, px: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifycontent: 'center', gap: 1.5, mb: 8 }}>
          <Typography variant="h3" sx={{ color: '#ba5d2c', fontWeight: 300 }}>/</Typography>
          <Typography 
            variant="h4" 
            sx={{ 
              fontWeight: 700, 
              letterSpacing: '0.05rem', 
              color: '#102a42' 
            }}
          >
            Featured
          </Typography>
        </Box>

        <Grid container spacing={4} sx={{ mb: 8 }}>
          {featuredProducts.map((product) => (
            <Grid item xs={12} sm={6} md={4} key={product.id}>
              <Box 
                sx={{ 
                  position: 'relative', 
                  height: 224, 
                  borderRadius: 1, 
                  mb: 2, 
                  overflow: 'hidden', 
                  cursor: 'pointer',
                  bgcolor: '#f1f5f8',
                  '&:hover img': { opacity: 0.5 },
                  '&:hover .search-icon-box': { opacity: 1 }
                }}
              >
                <Box 
                  component="img"
                  src={product.image} 
                  alt={product.name} 
                  sx={{ 
                    width: '100%', 
                    height: '100%', 
                    objectFit: 'cover', 
                    transition: '0.3s' 
                  }}
                />
                <Box 
                  className="search-icon-box"
                  sx={{ 
                    position: 'absolute', 
                    inset: 0, 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center', 
                    opacity: 0, 
                    transition: '0.3s' 
                  }}
                >
                  <Box 
                    sx={{ 
                      bgcolor: '#ba5d2c', 
                      p: 1.5, 
                      borderRadius: '50%', 
                      color: 'white', 
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: 3,
                      '&:hover': { bgcolor: '#a04e24' }
                    }}
                  >
                    <SearchIcon sx={{ fontSize: 20 }} />
                  </Box>
                </Box>
              </Box>
              <Typography 
                variant="h6" 
                sx={{ 
                  color: '#102a42', 
                  fontWeight: 400, 
                  letterSpacing: '0.05rem', 
                  textTransform: 'capitalize', 
                  textAlign:'center',
                  mb: 0.5,
                  fontSize: '1rem'
                }}
              >
                {product.name}
              </Typography>
              <Typography 
                variant="body2" 
                sx={{ 
                  color: '#617d98', 
                  textAlign:'center',
                  fontWeight: 700, 
                  letterSpacing: '0.05rem' 
                }}
              >
                ${product.price.toFixed(2)}
              </Typography>
            </Grid>
          ))}
        </Grid>

        <Box sx={{ display: 'flex', justifyContent: 'center' }}>
          <Button 
            component={Link} 
            to="/products" 
            variant="contained" 
            sx={{ 
              bgcolor: '#ba5d2c', 
              color: 'white', 
              px: 2.5, 
              py: 1, 
              borderRadius: 1, 
              fontSize: '0.875rem', 
              textTransform: 'uppercase', 
              letterSpacing: '0.15rem', 
              fontWeight: 600, 
              boxShadow: 2,
              '&:hover': { bgcolor: '#a04e24' }
            }}
          >
            all products
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default Home;