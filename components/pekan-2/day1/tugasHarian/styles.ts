import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: 16,
    backgroundColor: '#F2F2F2',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 12,
  },

  playground: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 10,
    marginBottom: 16,
  },

  flexDirection: {
    row: { flexDirection: 'row' },
    column: { flexDirection: 'column' },
    'row-reverse': { flexDirection: 'row-reverse' },
  },
  justifyContent: {
    'flex-start': { justifyContent: 'flex-start' },
    center: { justifyContent: 'center' },
    'space-between': { justifyContent: 'space-between' },
  },
  alignItems: {
    'flex-start': { alignItems: 'flex-start' },
    center: { alignItems: 'center' },
    stretch: { alignItems: 'stretch' },
  },

  box: {
    width: 60,
    height: 60,
    borderRadius: 6,
  },
  boxRed: { backgroundColor: 'red' },
  boxBlue: { backgroundColor: 'blue' },
  boxGreen: { backgroundColor: 'green' },

  controls: {
    gap: 10,
  },
  sectionTitle: {
    fontWeight: '600',
    marginTop: 4,
  },
  buttonRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
});

export default styles;
