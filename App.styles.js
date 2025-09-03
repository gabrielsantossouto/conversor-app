import { ScrollView, StyleSheet } from 'react-native'
import { colors } from './src/styles/colors'
import { Header } from 'react-native/Libraries/NewAppScreen'



export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },

    ScrollView: {
        flexGrow: 1,

    },
    content: { 
        flex: 1,
        paddingHorizontal: 24,
        paddingTop: 80,
        paddingBottom: 24,
    }, 
    Header: {
        marginbottom: 32,

    },
    title: { 
        fontSize: 32,
        fontWeight: 'bold',
        color: colors.text,
        marginBottom: 8,
    },
    subTitle: {
        color: colors.textSecondary,
        fontSize: 16,
    },
    card: { 
        backgroundColor: colors.cardBackground,
        borderRadius: 16,
        padding: 24,
        marginbottom: 24,
    },
    lable: {
        color: colors.textSecondary,
        marginBottom: 8,
        fontSize: 14,
    },
    currencyGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginHorizontal: -4,
        marginbottom: 12,
        alignItems: 'center', 
        justifyContent: 'center',
    },
    swapButton: {
        backgroundColor: colors.primary,
        padding: 12,
        borderRadius: 8,
    },
    swapButtonText: {
        color: colors.text,
        textAlign: 'center',
        fontSize: 18,
        fontWeight: "600"
    },
    converterButton: {
        backgroundColor: colors.primary,
        padding: 12,
        borderRadius: 8,
        marginTop: 15,
    },
    convertButtonDisabled: {
        backgroundColor: colors.disabled
    }
})