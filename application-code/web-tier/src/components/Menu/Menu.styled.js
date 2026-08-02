import styled from 'styled-components';

export const StyledMenu = styled.nav`
  display: flex;
  flex-direction: column;
  justify-content: center;
  background: rgba(15, 16, 41, 0.92);
  backdrop-filter: blur(20px);
  border-right: 1px solid rgba(99, 102, 241, 0.12);
  transform: ${({ open }) => open ? 'translateX(0)' : 'translateX(-100%)'};
  height: 100vh;
  text-align: left;
  padding: 2rem;
  position: absolute;
  top: 0;
  left: 0;
  transition: transform 0.3s ease-in-out;
  box-shadow: ${({ open }) => open ? '4px 0 30px rgba(0, 0, 0, 0.4)' : 'none'};
  z-index: 9;
  @media (max-width: ${({ theme }) => theme.mobile}) {
      width: 100%;
    }
  a {
    font-size: 1.6rem;
    text-transform: uppercase;
    padding: 1.5rem 0;
    font-weight: 700;
    letter-spacing: 0.3rem;
    color: #e2e8f0;
    text-decoration: none;
    transition: all 0.3s ease;
    @media (max-width: ${({ theme }) => theme.mobile}) {
      font-size: 1.3rem;
      text-align: center;
    }
    &:hover {
      color: #6c63ff;
      text-shadow: 0 0 20px rgba(108, 99, 255, 0.3);
    }
  }
`;